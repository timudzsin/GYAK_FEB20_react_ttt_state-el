import React, { createContext, useState } from "react";

export const TTTContext = createContext();

export const TTTProvider = ({ children }) => {
	const [fieldContentArray, setFieldContentArray] = useState([
		"",
		"X",
		"C",
		"V",
		"B",
		"N",
		"",
		"",
		"R",
	]);

	const [turn, setTurn] = useState(1);

	function setOorX(fieldIndex) {
		const temp = [...fieldContentArray];
		temp[fieldIndex] = turn % 2 === 0 ? "O" : "X";
		setFieldContentArray([...temp]);

		const temp2 = turn;
		temp2++;
		setTurn(temp2);
	}

	return (
		<TTTContext.Provider
			value={{
				fieldContentArray,
				turn,
				setOorX,
			}}
		>
			{children}
		</TTTContext.Provider>
	);
};
