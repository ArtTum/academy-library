export default function validate(schema) {
  return function validateRequest(req, _res, next) {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    if (!result.success) {
      const error = new Error(
        result.error.issues.map((issue) => issue.message).join(", "),
      );
      error.statusCode = 400;
      return next(error);
    }

    req.body = result.data.body ?? req.body;
    req.params = result.data.params ?? req.params;
    req.validatedQuery = result.data.query ?? req.query;
    return next();
  };
}
