import React from "react";

type Props = {
	entry: string;
	error: string | null;
};

export function Display({ entry, error }: Props) {
	return (
		<div className="calc__displayWrap">
			<output className="calc__display" aria-label="display" aria-live="polite">
				{entry}
			</output>
			{error ? (
				<div className="calc__error" aria-label="error">
					{error}
				</div>
			) : null}
		</div>
	);
}

export default Display;
