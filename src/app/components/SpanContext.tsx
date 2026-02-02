export default function SpanContext ({ info, classNameInfo = ""}) {

    return (
        <span  className={` ${classNameInfo}`}>
            {info}
        </span>
    );
}