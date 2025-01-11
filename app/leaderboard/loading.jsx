const SkeletonLoader = () => {
    return (
        <div className="w-full sm:w-3/4 lg:w-2/3 mx-auto p-6 theme-bg rounded-lg shadow-lg animate-pulse">
            {/* Game Name Placeholder */}
            <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-700 rounded mx-auto mb-6"></div>

            {/* Tab Buttons Placeholder */}
            <div className="flex flex-wrap justify-center mb-4 gap-2">
                {[...Array(3)].map((_, index) => (
                    <div
                        key={index}
                        className="h-8 w-20 bg-gray-300 dark:bg-gray-700 rounded"
                    ></div>
                ))}
            </div>

            {/* Leaderboard Skeleton List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, index) => (
                    <div
                        key={index}
                        className="relative flex items-center px-5 py-4 rounded-lg shadow-md theme-secondary-bg"
                    >
                        {/* Avatar Placeholder */}
                        <div className="flex-none w-12 h-12 mr-4 rounded-full bg-gray-300 dark:bg-gray-700"></div>

                        {/* Text Placeholder */}
                        <div className="flex-1">
                            <div className="h-4 bg-gray-300 dark:bg-gray-700 w-3/4 mb-2 rounded"></div>
                            <div className="h-3 bg-gray-300 dark:bg-gray-700 w-1/2 rounded"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkeletonLoader;
