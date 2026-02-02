import HeadingH1 from "./Heading/HeadingH1"
import HeadingH3 from "./Heading/HeadingH3"
import Paragraph from "./Paragraph";
import SpanContext from "./SpanContext";
import TaskList from "./TaskList";

type CardProps = {
    className?: string;

    heading1?: string;
    classNameH1?: string;

    headingH3?: string;
    classNameH3?: string;

    text?: string;
    classNameText?: string;

    task?: string[];             // adjust type if tasks are objects
    classNameList?: string;
    classNameLi?: string;

    date?: string;
    classNameInfo?: string;

    children?: React.ReactNode;
};
export default function Card({
                                 className = "",
                                 heading1 = "",
                                 classNameH1 = "",
                                 headingH3 = "",
                                 classNameH3 = "",
                                 text = "",
                                 classNameText = "",
                                 task = [],
                                 classNameList = "",
                                 classNameLi = "",
                                 date = "",
                                 classNameInfo = "",
                                 children = null,
                             }: CardProps)
{
    return (
        <div className={`${className}`}>
            <div>
                <HeadingH1
                    classNameH1={classNameH1}
                    heading1={heading1}>
                </HeadingH1>
                <div className="">
                    <HeadingH3
                        classNameH3={classNameH3}
                        headingH3={headingH3}>
                    </HeadingH3>
                    {children}
                </div>
                <Paragraph
                    classNameText={classNameText}
                    text={text}>
                </Paragraph>

                <TaskList
                    tasks={task}
                    classNameList={classNameList}
                    classNameLi={classNameLi}>
                </TaskList>
                <SpanContext
                    classNameInfo={classNameInfo}
                    info={date}>
                </SpanContext>
            </div>
        </div>
    );
}
