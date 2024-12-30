// import { Vortex } from 'react-loader-spinner'

const LoaderVortex = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            {/* <Vortex
                visible={true}
                height="80"
                width="80"
                ariaLabel="vortex-loading"
                wrapperStyle={{}}
                wrapperClass="vortex-wrapper"
                colors={['red', 'green', 'blue', 'yellow', 'orange', 'purple']}
            /> */}
            <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
        </div>
    )
}

export default LoaderVortex;