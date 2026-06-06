module.exports = () => {
  const emit = jest.fn();

  return {
    to: jest.fn(() => ({
      emit,
    })),
    emit,
  };
};