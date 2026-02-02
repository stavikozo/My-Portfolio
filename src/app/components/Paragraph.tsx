export default function Paragraph ({ text, classNameText = ""}) {

    return (
        <p  className={` ${classNameText}`}>
            {text}
        </p>
    );
}