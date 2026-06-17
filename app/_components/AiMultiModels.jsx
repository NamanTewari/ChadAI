"use client"
import React, { useState } from 'react'
import { Switch } from "@/components/ui/switch"

import Image from 'next/image'
import AiModelList from './../../shared/AiModelList'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MessageSquare } from 'lucide-react'


function AiMultiModels() {
    const[aiModelList, setAiModelList] = useState(AiModelList)
    const onToogleChange=(model , value)=>{
        setAiModelList((prev)=>
            prev.map((m=>(
                m.model ===model?{...m , enable:value}:m
            ))
        ))
    }

  return (
    <div className = 'flex flex-1 h-[75vh] border-b'>
        {aiModelList.map((model , index)=>(
            <div key={index} className = 'flex flex-col border-r  h-full overflow-auto min-w-[400px]'>
            <div  className = 'flex w-full h-[60px] items-center justify-between border-b p-4 '>
                <div className = 'flex  items-center gap-4'>
                <Image src = {model.icon} alt={model.model}
                width = {24} height ={24}/>

            {model.enable &&  <Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder={model.subModel[0].name} />
  </SelectTrigger>
  <SelectContent>
    {model.subModel.map((subModel , index)=>(
<SelectItem key= {index} value={subModel.name}>{subModel.name}</SelectItem>
    ))}
    
    <SelectItem value="dark">Dark</SelectItem>
    <SelectItem value="system">System</SelectItem>
  </SelectContent>
</Select>}
                
                    </div>
                    <div>
                   {model.enable?  <Switch checked ={model.enable}
                            onCheckedChange = {(v)=>onToogleChange(model.model , v)}/>
                            :<MessageSquare onClick={()=>onToogleChange(model.model , true)}/>}
                        </div>
            </div>
            </div>
        ))} 
    </div>
  )
}

export default AiMultiModels