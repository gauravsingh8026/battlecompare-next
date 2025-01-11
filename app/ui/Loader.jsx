// import { Audio } from 'react-loader-spinner'

const Loader = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin h-16 w-16 border-4 border-[var(--secondary-text)] border-t-transparent rounded-full"></div>
            {/* <Audio
                height="80"
                width="80"
                radius="9"
                color="#2563eb"
                ariaLabel="loading"
                wrapperStyle
                wrapperClass
            /> */}
        </div>
    )
}

export default Loader;
