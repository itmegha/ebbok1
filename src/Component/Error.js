import { useRouteError } from "react-router-dom";

function Error(){
     const err = useRouteError();
     console.log(err);
    return(
        <>
        <h1>{err.status}</h1>
        <h2>{err.statusText}</h2>
        <p>{err.data}</p>
        <img src="https://media.istockphoto.com/id/1405609480/vector/alert-security-technology-research-find-bug.jpg?s=612x612&w=0&k=20&c=Hjk7gKYKGf3oJXWHwdRh-5kX5vujdQ9KrrWu6lfy7r8="/>
        </>
    )
}
export default Error;