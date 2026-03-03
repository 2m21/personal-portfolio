import { motion } from "motion/react"
import { Sun, Moon } from 'lucide-react'

function SwitchModeIcon(props :any) {

    const mainColorLight : string = '#FFFCF0';
    const mainColorDark : string = '#100F0F';
    const grayColorLight : string = '#575653';
    const grayColorDark : string = '#878580';

    const mediumSize : string = '16';


    return (
        <motion.div
        className={props.inverse === false ? "switch-mode-icon" : "switch-mode-icon-inverse"}
        transition={{duration: 0.1}}
        whileTap={{ scale: 0.9 }}
        >
            {props.type === 'Sun' && (
                <Sun size={mediumSize} color={props.theme ? grayColorDark : mainColorDark}/>
            )
            }
            {props.type === 'Moon' && (
                <Moon size={mediumSize} color={props.theme ? mainColorLight : grayColorLight}/>
            )
            }
        </motion.div>
    )
}

export default SwitchModeIcon;