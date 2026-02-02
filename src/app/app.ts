import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practice');
      username="" 
    ngname="shivani";

  getUserName(event:Event)
  {
    const name=(event?.target as HTMLInputElement).value;
    // console.log(name);
    this.username=name
  }

  getValue(value:string)
  {
    console.log("the value is "+value);
  }

      count:number=0;


      handleCounter(val:string)
      {
        if(val=='minus')
        {
          this.count=this.count-1;
        }
        else if(val=='plus')
        {
          this.count=this.count+1;
        }
        else{
          this.count=0;
        }
      }



      task="1st task";
      taskList:{id:number,name:string}[]=[];

      addTask()
      {
        this.taskList.push({id:this.taskList.length+1,name:this.task});
        console.log(this.task);
        // this.task=empty;
      }

      deleteTask(id:number)
      {
        this.taskList=this.taskList.filter((item)=>item.id!=id);
      }

}
