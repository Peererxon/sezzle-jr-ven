export type HttpRequestOptions = {
	headers?: Record<string, string>;
	body?: unknown;
	signal?: AbortSignal;
};

export interface HttpClient {
	post<T>(url: string, options?: HttpRequestOptions): Promise<T>;
}

export class FetchHttpClient implements HttpClient {
	async post<T>(url: string, options: HttpRequestOptions = {}): Promise<T> {
		const response = await fetch(url, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...options.headers,
			},
			body:
				options.body === undefined ? undefined : JSON.stringify(options.body),
			signal: options.signal,
		});

		if (!response.ok) {
			let errorMessage = "Request failed";
			try {
				const errorBody = (await response.json()) as { message?: string };
				if (typeof errorBody.message === "string") {
					errorMessage = errorBody.message;
				}
			} catch (_) {
				console.error("Error parsing error response" + _);
			}
			throw new Error(errorMessage);
		}

		return (await response.json()) as T;
	}
}
