let asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((error) =>
      next(erorr),
    );
  };
};

module.exports = asyncHandler;
