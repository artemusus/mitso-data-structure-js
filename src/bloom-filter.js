import { NotImplementedError } from '../extensions/index.js';

export default class BloomFilter {
  constructor(size = 100) {
    this.storage = this.createStore(size);
    this.size = size;
  }

  insert(item) {
    const hashValues = this.getHashValues(item);
    hashValues.forEach(index => {
      this.storage.setValue(index, 1);
    });
  }

  mayContain(item) {
    const hashValues = this.getHashValues(item);
    return hashValues.every(index => this.storage.getValue(index) === 1);
  }

  createStore(size) {
    const data = {};
    return {
      getValue(index) {
        return data[index] || 0;
      },
      setValue(index, value) {
        data[index] = value;
      }
    };
  }

  hash1(item) {
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = item.charCodeAt(i) + (hash << 5) + hash;
    }
    return Math.abs(hash) % this.size;
  }

  hash2(item) {
    let hash = 5381;
    for (let i = 0; i < item.length; i++) {
      hash = ((hash << 5) + hash) + item.charCodeAt(i);
    }
    return Math.abs(hash) % this.size;
  }

  hash3(item) {
    let hash = 0;
    for (let i = 0; i < item.length; i++) {
      hash = ((hash << 5) - hash) + item.charCodeAt(i);
    }
    return Math.abs(hash) % this.size;
  }

  getHashValues(item) {
    return [this.hash1(item), this.hash2(item), this.hash3(item)];
  }
}