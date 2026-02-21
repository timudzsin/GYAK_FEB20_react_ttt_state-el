import React, { createContext, useState } from "react";

export const TTTContext = createContext();

export const TTTProvider = ({ children }) => {
	const [fieldContentArray, setFieldContentArray] = useState([
		"",
		"",
		"",
		"",
		"",
		"",
		"",
		"",
		"",
	]);

	const [turn, setTurn] = useState(1);

	function setOorX(fieldIndex) {
		if (fieldContentArray[fieldIndex] !== "") return;

		const temp = [...fieldContentArray];
		temp[fieldIndex] = turn % 2 === 0 ? "O" : "X";
		setFieldContentArray(temp);

		setTurn(turn + 1);

		checkWin(temp);
	}

	function checkWin(board) {
		const winPatterns = [
			[0, 1, 2], // top row
			[3, 4, 5], // middle row
			[6, 7, 8], // bottom row
			[0, 3, 6], // left column
			[1, 4, 7], // middle column
			[2, 5, 8], // right column
			[0, 4, 8], // diagonal
			[2, 4, 6], // diagonal
		];

		for (let [a, b, c] of winPatterns) {
			if (
				board[a] !== "" &&
				board[a] === board[b] &&
				board[a] === board[c]
			) {
				console.log(board[a]); // returns "X" or "O"
				return board[a];
			}
		}

		console.log(null); // no winner
		return null;
	}

	return (
		<TTTContext.Provider
			value={{
				fieldContentArray,
				setOorX,
			}}
		>
			{children}
		</TTTContext.Provider>
	);
};
