class httpError extends Error {
  constructor(message, Statuscode) {
    super(message);
    this.Statuscode = Statuscode;
  }
}

export default httpError;
