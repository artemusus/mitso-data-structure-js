import { NotImplementedError } from '../extensions/index.js';
import { ListNode } from '../extensions/list-node.js';

/**
 * Implement the Queue with a given interface via linked list (use ListNode extension above).
 *
 * @example
 * const queue = new Queue();
 *
 * queue.enqueue(1); // adds the element to the queue
 * queue.enqueue(3); // adds the element to the queue
 * queue.dequeue(); // returns the top element from queue and deletes it, returns 1
 * queue.getUnderlyingList() // returns { value: 3, next: null }
 */
export default class Queue {
  constructor() {
    this.head = null;  // указатель на первый элемент очереди
    this.tail = null;  // указатель на последний элемент очереди
  }

  // Вернуть связный список, лежащий в основе очереди
  getUnderlyingList() {
    return this.head;
  }

  // Добавить элемент в конец очереди
  enqueue(value) {
    const newNode = new ListNode(value);

    if (this.tail) {
      // Если очередь не пустая — добавляем после текущего хвоста
      this.tail.next = newNode;
      this.tail = newNode;
    } else {
      // Если очередь пустая — новый узел становится и головой, и хвостом
      this.head = newNode;
      this.tail = newNode;
    }
  }

  // Извлечь элемент из начала очереди
  dequeue() {
    if (!this.head) {
      return undefined;  // очередь пуста
    }

    const value = this.head.value;  // запоминаем значение
    this.head = this.head.next;     // сдвигаем голову на следующий узел

    // Если голова стала null — значит очередь опустела, обнуляем и хвост
    if (!this.head) {
      this.tail = null;
    }

    return value;
  }
}