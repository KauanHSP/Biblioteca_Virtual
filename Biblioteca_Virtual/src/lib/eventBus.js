/*
    Este arquivo permite que os arquivos se comuniquem entre si, assim eles não precism
  passar props um para o outro várias vezes, agora entendi como ele funciona professor! :)
*/
const listeners = [];

export const eventBus = {
  subscribe(callback) {
    listeners.push(callback);

    return () => {
      const index = listeners.indexOf(callback);

      if (index !== -1) {
        listeners.splice(index, 1);
      }
    };
  },

  emit(message) {
    listeners.forEach((listener) => listener(message));
  },

  publish(message) {
    this.emit(message);
  }
};