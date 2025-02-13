// import { Audio } from 'react-loader-spinner'

const Loading = () => {
    return (
<div className="h-full flex flex-col">
        <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 ">
            <div className="relative theme-bg p-4 shadow-md w-full text-center flex flex-col items-center justify-center ">
                <div className="logo-container absolute top-[10px] left-1/2 transform -translate-x-1/2 w-14 h-14 sm:w-20 sm:h-20 bg-gray-300 rounded-full"></div>
                <div className="w-96 mt-20 space-y-4 flex flex-col items-center animate-pulse">
                    <div className="h-6 sm:h-8 bg-[var(--primary-text)] rounded w-3/4"></div>
                    <div className="h-6 sm:h-8 bg-[var(--primary-text)] rounded w-1/2"></div>
                    <div className="h-6 bg-[var(--primary-text)] rounded w-1/3"></div>
                    <div className="h-8 sm:h-10 bg-[var(--primary-text)] rounded w-1/2"></div>
                </div>
            </div>
            <div className="relative theme-secondary-bg p-4 shadow-md w-full text-center flex flex-col items-center justify-center">
                <div className="logo-container absolute top-[10px] left-1/2 transform -translate-x-1/2 w-14 h-14 sm:w-20 sm:h-20 bg-gray-300 rounded-full"></div>
                <div className="mt-20 space-y-4 flex flex-col items-center animate-pulse w-96">
                    <div className="h-6 sm:h-8 bg-[var(--primary-text)] rounded w-3/4"></div>
                    <div className="h-6 sm:h-8 bg-[var(--primary-text)] rounded w-1/2"></div>
                    <div className="h-6 bg-[var(--primary-text)] rounded w-1/3"></div>
                    <div className="h-8 sm:h-10 bg-[var(--primary-text)] rounded w-1/2"></div>
                </div>

            </div>
            
            </div>
            <div className="flex-none flex justify-between p-2 sm:p-4 shadow-md animate-pulse">
                <div className="h-4 sm:h-6 bg-[var(--primary-text)] rounded w-32"></div>
                <div className="h-4 sm:h-6 bg-[var(--primary-text)] rounded w-32"></div>


            </div>
        </div>
    )
}

export default Loading;
