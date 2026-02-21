import React, { useContext } from "react";
import { TTTContext } from "../contexts/TTTContext";
import "./Field.css";

export default function Field(props) {
	const { setOorX } = useContext(TTTContext);

	function onClick() {
		setOorX(props.index);
	}

	return (
		<div className="Field" onClick={onClick}>
			{props.fieldContent}
		</div>
	);
}
