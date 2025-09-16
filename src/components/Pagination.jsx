import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export const Pagination = () => {
	const { page, handlePageChange, totalPages } = useContext(AppContext);

	return (
		<div className="fixed bottom-0 left-0 bg-white  border-t-2 border-t-gray-400 py-4 w-full flex justify-center items-center">
			<div className="flex max-w-[640px] w-11/12   justify-between items-baseline">
				<div >
					{page > 1 && (
						<button
							className="font-semibold px-3 border-2 border-gray-300 rounded-md py-1 mr-4"
							onClick={() =>
								handlePageChange(
									page - 1
								)
							}
						>
							Previous
						</button>
					)}

					{page < totalPages && (
						<button
							className="font-semibold px-4 border-2 border-gray-300 rounded-md py-1 "
							onClick={() =>
								handlePageChange(
									page + 1
								)
							}
						>
							Next
						</button>
					)}
				</div>
		
    
    		<p className="font-semibold">
					Page {page} of {totalPages}
				</p>
			</div>
		</div>
	);
};
