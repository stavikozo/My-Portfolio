import React from "react";

export default function TaskList ({ tasks=[], classNameList = "", classNameLi= ""}) {

    return (

        <ul className={classNameList}>
            {tasks.map((task, index) => (
                <li key={index} className={`${classNameLi}`}>
                    <span>{task}</span>
                </li>
            ))}
        </ul>

    );
}