import "../globals.css";
import { motion } from "motion/react"
import InteractiveIcon from "./interactiveIcon";

export default function SecondaryButton(props: any) {

    return (
        <motion.button
            className='button-secondary'
            whileTap={{ scale: 0.97 }}
            >
                {props.inverse && (
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type={props.icon} small={true}/>
                )}
                <p className="make-dark-text">{props.text}</p>
                {!props.inverse && (
                    <InteractiveIcon inverse={false} rounded={false} theme={props.theme} type={props.icon} small={true}/>
                )}
        </motion.button>
    );
}