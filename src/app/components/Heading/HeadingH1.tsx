export default function H1 ({ heading1, classNameH1 = ""}) {


    return (
        <h1  className={` ${classNameH1}`}>
            {heading1}
        </h1>
    );
}