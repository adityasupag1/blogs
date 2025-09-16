import { useContext } from "react";
import Spinner from "./Spinner";
import { AppContext } from "../context/AppContext";
import Card from "./Card";

export const Blogs = () => {
	//consume
	const { loading, posts } = useContext(AppContext);

	return (
		<div className="w-11/12 max-w-[640px]">
			{loading ? (
				<Spinner />
			) : posts.length === 0 ? (
				<div>
					<p>No post found</p>
				</div>
			) : (
        <Card />
			)}
		</div>
	);
};
