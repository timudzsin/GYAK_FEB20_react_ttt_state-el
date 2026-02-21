import React, { useContext } from "react";
import { TTTContext } from "../contexts/TTTContext";
import Field from "./Field";
import "./Board.css";

export default function Items() {
	const { fieldContentArray } = useContext(TTTContext);

	return (
		<div className="Board">
			{fieldContentArray.map((fieldContent, index) => {
				return <Field key={index} index={index} fieldContent={fieldContent}></Field>;
			})}
		</div>
	);
}
