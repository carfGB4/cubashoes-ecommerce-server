export class HttpError extends Error {
    status;
    constructor(status, message) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
    }
}
export const httpError = (status, message) => new HttpError(status, message);
//# sourceMappingURL=httpError.js.map