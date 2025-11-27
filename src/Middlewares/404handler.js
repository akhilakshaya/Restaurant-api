const handler404 = (req,res, next) => {
     const error = new Error(
          "The page/resource tou are looking for does not exist!"
     );
     error.status = 404;
     next(error);
     
};

export default handler404;