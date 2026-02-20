import React, { useContext } from "react";
import { TTTContext } from "../contexts/TTTContext";
import "./Field.css";

export default function Field(props) {
	const { setOorX } = useContext(TTTContext);

	return <div className="Field">{props.fieldContent}</div>;
}
