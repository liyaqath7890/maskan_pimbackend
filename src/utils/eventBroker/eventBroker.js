import { EventEmitter } from 'events';

class EventBrokerClass extends EventEmitter {
  publish(event, data) {
    this.emit(event, data);
  }
  subscribe(event, callback) {
    this.on(event, callback);
  }
}

export const EventBroker = new EventBrokerClass();
