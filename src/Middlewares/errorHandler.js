const errorHandler = (err,req,res,next) => {
     console.error("Error: ",err.message);
     res.status(err.status || 5000).json({
          success: false,
     message: err.message || "Oops! Something went wrong!",
     });
};

export default errorHandler;
