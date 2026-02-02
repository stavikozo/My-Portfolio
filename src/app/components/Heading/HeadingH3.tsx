

export default function H3 ({ headingH3, classNameH3= ""}) {


return (
        <h3 className={` ${classNameH3}`}>
            {headingH3}
        </h3>
    );
}