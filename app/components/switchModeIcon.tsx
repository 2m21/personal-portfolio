import { motion } from "motion/react"
import { Sun, Moon } from 'lucide-react'

function SwitchModeIcon(props :any) {

    const mainColorLight : string = '#010923';
    const mainColorDark : string = '#E6ECFE';

    const smallSize : string = '12';
    const mediumSize : string = '16';


    return (
        <motion.div
        className={props.inverse === false ? "switch-mode-icon" : "switch-mode-icon-inverse"}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        >
            {props.type === 'Sun' && (
                <Sun size={mediumSize} color={props.theme ? mainColorLight : mainColorDark}/>
            )
            }
            {props.type === 'Moon' && (
                <Moon size={mediumSize} color={props.theme ? mainColorLight : mainColorDark}/>
            )
            }
        </motion.div>
    )
}

export default SwitchModeIcon;