import React from 'react';

interface InstructorProps {
    details: {
        name: string;
        role: string;
        image: string;
        description: string;
    };
}

const Instructor: React.FC<InstructorProps> = (props) => {
    const { details } = props;
    const { name, role, image, description } = details;
    return (
        <div className="md:col-span-4 flex-column justify-between  p-4 rounded-lg border bg-card hover:hue-rotate-15 active:shadow-blue-300/100 shadow-sm text-card-foreground m-auto">         
            <img src={image} alt="" className="m-auto"/>
            <div className="ps-3 pt-3">
              <p className="text-md font-bold">{role} </p>
              <p className="text-lg font-bold">{name}</p>
              
              <p>{description}</p>
            </div>
          </div>
    );
};

export default Instructor;