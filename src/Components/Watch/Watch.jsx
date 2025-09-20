import { useEffect, useState } from "react";
import "./Watch.css";

const Watch = () => {
	const [times, setTimes] = useState(
		new Date().toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: true,
		})
	);
	const [intervalId, setIntervalId] = useState(null);

	const startWatch = () => {
		if (!intervalId) {
			setTimes(new Date().toLocaleTimeString());

			const id = setInterval(() => {
				setTimes(
					new Date().toLocaleTimeString([], {
						hour: "2-digit",
						minute: "2-digit",
						second: "2-digit",
						hour12: true,
					})
				);
			}, 1000);

			setIntervalId(id);
		}
	};

	const stopWatch = () => {
		if (intervalId) {
			clearInterval(intervalId);
			setIntervalId(null);
		}
	};

	useEffect(() => {
		return () => {
			if (intervalId) clearInterval(intervalId);
		};
	}, [intervalId]);

	return (
		<div className="watch-container container">
			<div className="row">
				<div className="col-md-6">
					<h1>{times}</h1>

					<button onClick={startWatch} className="btn">
						Start
					</button>
					<button onClick={stopWatch} className="btn">
						Stop
					</button>
				</div>
			</div>
		</div>
	);
};

export default Watch;
