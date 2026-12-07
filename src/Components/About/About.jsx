import AboutHeader from "../AboutHeader/AboutHeader";
import Rateus from "../Rateus/Rateus";
import Writers from "../Writers/Writers";
import {posts} from "../../Data/posts.json"
import ContactUs from "../ContactUs/ContactUs";

export default function About() {
  return (
    <>
    <AboutHeader/>
    <Rateus/>
    <Writers posts={posts}/>
    <ContactUs/>
    </>
  )
}
