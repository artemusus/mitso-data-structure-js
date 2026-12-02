import { NotImplementedError } from '../extensions/index.js';
import { Node } from '../extensions/list-tree.js';

/**
 * Implement simple binary search tree according to task description
 * using Node from extensions
 */
export default class BinarySearchTree {
  constructor() {
    this.rootNode = null;
  }

  // Возвращает корневой узел дерева
  root() {
    return this.rootNode;
  }

  // Добавляет узел с data в дерево
  add(data) {
    const newNode = new Node(data);

    if (this.rootNode === null) {
      this.rootNode = newNode;
      return;
    }

    let current = this.rootNode;

    while (true) {
      if (data < current.data) {
        // Идём влево
        if (current.left === null) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        // Идём вправо (data >= current.data)
        if (current.right === null) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  // Возвращает true, если узел с data есть в дереве
  has(data) {
    return this.find(data) !== null;
  }

  // Возвращает узел с data или null
  find(data) {
    let current = this.rootNode;

    while (current !== null) {
      if (data === current.data) {
        return current;
      } else if (data < current.data) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return null;
  }

  // Удаляет узел с data из дерева
  remove(data) {
    this.rootNode = this._removeNode(this.rootNode, data);
  }

  // Вспомогательный рекурсивный метод для удаления узла
  _removeNode(node, data) {
    if (node === null) {
      return null;
    }

    if (data < node.data) {
      // Искомый узел в левом поддереве
      node.left = this._removeNode(node.left, data);
      return node;
    } else if (data > node.data) {
      // Искомый узел в правом поддереве
      node.right = this._removeNode(node.right, data);
      return node;
    } else {
      // Нашли узел для удаления — три случая:

      // Случай 1: узел — лист (нет потомков)
      if (node.left === null && node.right === null) {
        return null;
      }

      // Случай 2: узел имеет только правого потомка
      if (node.left === null) {
        return node.right;
      }

      // Случай 3: узел имеет только левого потомка
      if (node.right === null) {
        return node.left;
      }

      // Случай 4: узел имеет двух потомков
      // Находим минимальный узел в правом поддереве (inorder successor)
      let minNode = node.right;
      while (minNode.left !== null) {
        minNode = minNode.left;
      }

      // Копируем значение минимального узла в текущий
      node.data = minNode.data;

      // Удаляем минимальный узел из правого поддерева
      node.right = this._removeNode(node.right, minNode.data);
      return node;
    }
  }

  // Возвращает минимальное значение в дереве
  min() {
    if (this.rootNode === null) {
      return null;
    }

    let current = this.rootNode;
    while (current.left !== null) {
      current = current.left;
    }

    return current.data;
  }

  // Возвращает максимальное значение в дереве
  max() {
    if (this.rootNode === null) {
      return null;
    }

    let current = this.rootNode;
    while (current.right !== null) {
      current = current.right;
    }

    return current.data;
  }
}