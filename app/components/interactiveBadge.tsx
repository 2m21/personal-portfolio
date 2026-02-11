'use client'
import { motion } from "motion/react"
import { useState} from "react";
import { Star } from 'lucide-react'
import "../globals.css";

interface InteractiveBadgeProps {
    theme: boolean;
    text: string;
}

export default function InteractiveBadge ({theme, text}: InteractiveBadgeProps) {

    const mainColorLight : string = "#0542FA";
    const mainColorDark : string = "#BEE31C";

    return (
        <div className="project-choice">
            <Star color={theme ? mainColorDark : mainColorLight} size='14'/>
            <p>{text}</p>
        </div>
    )
}