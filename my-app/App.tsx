import { StatusBar } from "expo-status-bar"
import Login from "./src/screens/Login/index"

export default function App(){
  return (
    <>
      <Login />
      <StatusBar style="auto" />
    </>
  )
}