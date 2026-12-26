import React from 'react'
import Card from './Card'
import { useState } from 'react';
const Cards = (props) => {
	let courses = props.courses;
	let category = props.category;
	const [likedCourses, setLikedCourses] = useState([]);
	let allCourses = [];
	//returns you a list of all courses received from the api response
	const getCourses = () => {
		if (category === "All") {
			Object.values(courses).forEach((courseCategory) => {
				courseCategory.forEach((course) => {
					allCourses.push(course);

				})
			})
			return allCourses;
		}
		else {
			//main sirf specific category ka data array karunga
			return courses[category];
		}
	}
	return (
		<div className='flex flex-wrap justify-center gap-4 mb-4'>
			{!courses ? (
				<div>
					<p>No Data Found</p>
				</div>
			) : null}
			{
				getCourses().map((course) => {
					return <Card key={course.id} course={course}
						likedCourses={likedCourses} setLikedCourses={setLikedCourses} />
				})}
		</div>
	)
}
export default Cards