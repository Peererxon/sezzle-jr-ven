export class DivisionByZeroError extends Error {
	constructor() {
		super("Division by zero is not allowed");
		this.name = "DivisionByZeroError";
	}
}

export class InvalidNumberError extends Error {
	constructor(field: string) {
		super(`Invalid number provided for ${field}`);
		this.name = "InvalidNumberError";
	}
}

export class UnknownError extends Error {
	constructor(message = "An unknown error occurred") {
		super(message);
		this.name = "UnknownError";
	}
}