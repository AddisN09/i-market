const emit = jest.fn();

const io = {
  to: jest.fn().mockReturnValue({
    emit,
  }),
  emit,
};

module.exports = io;