import { Vortex } from 'react-loader-spinner'

const LoaderVortex = () => {
    return (
        <div className="flex justify-center items-center h-screen">
            <Vortex
                visible={true}
                height="80"
                width="80"
                ariaLabel="vortex-loading"
                wrapperStyle={{}}
                wrapperClass="vortex-wrapper"
                colors={['red', 'green', 'blue', 'yellow', 'orange', 'purple']}
            />
        </div>
    )
}

export default LoaderVortex;