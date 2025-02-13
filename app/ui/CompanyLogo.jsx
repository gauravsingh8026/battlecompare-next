import React, { useState } from "react";

const CompanyLogo = ({ imageUrl,companySymbol, companyName, imageWidth=100, imageHeight=100,imageClass }) => {
    const [imageError, setImageError] = useState(false);
   
    const logoFontStyle = {
        fontFamily: "'Montserrat', 'Arial', sans-serif",
        letterSpacing: '0.05em',
        textTransform: 'uppercase'
    };
    return (
        <div className=" logo-container z-10">
        
                  {imageUrl && !imageError ? (
                    <img
                        src={imageUrl}
                        alt={`logo of ${companyName}`}
                        width={imageWidth}
                        height={imageHeight}
                        className={`logo object-contain ${imageClass}`}
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <span className={`font-[Montserrat] tracking-widest text-lg text-foreground rounded flex justify-center items-center font-bold ${imageClass} border-2`}>{companySymbol}</span>
                )}
        
                </div>
        
    );
};

export default CompanyLogo;
