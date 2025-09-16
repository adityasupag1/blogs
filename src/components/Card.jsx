import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Card = () => {

  const {posts} = useContext(AppContext)


	return (
		<div className="my-20 ">
			{
      posts.map((post) => (
				<div key={post.id} className="mt-2">
					<p className="font-bold text-xl">
						{post.title}
					</p>
					<p>
						By <span className="italic">{post.author}</span> On{" "}
						<span className="font-bold underline">{post.category}</span>
					</p>
					<p>Post on {post.date} </p>
					<p className="mt-4">{post.content}</p>
					<p className="mt-1 mb-9 flex flex-wrap">
						{post.tags.map((tag, index) => (
							<span
              className="text-blue-800 text-sm  font-semibold underline mr-2"
								key={index}
							>{`#${tag}`}</span>
						))}
					</p>
				</div>
			))}
		</div>
	);
};
export default Card;
