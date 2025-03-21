import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import React from "react";

function Community() {
    const [email, setEmail] = React.useState("");
      const [isValid, setIsValid] = React.useState(false);

    return (
        <>
            <div className="flex justify-center w-full bg-gray-100 py-24">
                <div className="flex flex-col items-center justify-center w-full">
                    <h3 className="text-4xl text-center font-bold tracking-tight">
                        Join Our Community
                    </h3>
                    <p className="text-md mt-2 ps-5 text-muted-foreground">
                        Enter your email address to register for our newsletter subscription!
                    </p>
                    <form className="relative lg:flex justify-center my-5 lg:gap-2" onSubmit={(e) => {
                        e.preventDefault();
                        if (isValid) {
                        window.location.href = "https://www.linkedin.com/groups/14589161/";
                        }
                    }}>
                    <Input
                        type="email"
                        placeholder="Enter your email"
                        className="pr-12 lg:w-80"
                        value={email}
                        onChange={(e) => {
                        setEmail(e.target.value);
                        setIsValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value));
                        }}
                        required
                    />
                    <div className="flex items-center my-3 lg:my-0 justify-center">
                        <Button
                            type="button"
                            size="icon"
                            className={`bg-orange-600  py-2 px-14 hover:bg-teal-600 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-primary  ${
                            isValid ?  "":"cursor-not-allowed" 
                            }`}
                            disabled={!isValid}
                            onClick={() => {
                            if (isValid) {
                                window.location.href = "https://www.linkedin.com/groups/14589161/";
                            }
                            }}
                        >Subscribe
                            
                        </Button>
                    </div>
                    </form>
                    
                </div>
            </div>
            
        </>
    );
}

export default Community;
