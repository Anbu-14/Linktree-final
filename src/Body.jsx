import Heroslider from "./Heroslider.jsx"
function Body(){
    return(
        <>  
            <div className="container">
                <div className="bodyContainer">
                    <h1 id="title">A link in bio built for you.</h1>
                    <p>Join 70M+ people using Linktree for their link in bio. 
                        One link to help you share everything you create, curate 
                        and sell from your Instagram, TikTok, Twitter, YouTube and 
                        other social media profiles.
                    </p>
                    <div className="inputNSea">
                        <input id="inputBox" placeholder="Enter here"></input>
                        <button id="getStartedButton">Get started for free</button>
                    </div>
                </div>
                <div className="herosection">
                    <Heroslider />
                </div>
            </div>
        </>
    );
}
export default Body
