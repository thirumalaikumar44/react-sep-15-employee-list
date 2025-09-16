import { Component, Fragment } from "react";

export class EmployeeList extends Component{
	constructor(){
		super()
		this.state=	{
			employeeList : [
				{ id: "1", name: "Thirumalaikumar", department: "Engineering", email: "thirumalaikumar@example.com", age: 34, joiningDate: "2021-03-15", status: "Active" },
				{ id: "2", name: "Priya Sharma", department: "HR", email: "priya.sharma@example.com", age: 29, joiningDate: "2021-03-15", status: "Active" },
				{ id: "3", name: "Rahul Verma", department: "Finance", email: "rahul.verma@example.com", age: 34, joiningDate: "2019-07-22", status: "Active" },
				{ id: "4", name: "Sneha Patel", department: "Marketing", email: "sneha.patel@example.com", age: 27, joiningDate: "2022-01-10", status: "Active" },
				{ id: "5", name: "Amit Singh", department: "Sales", email: "amit.singh@example.com", age: 31, joiningDate: "2020-11-05", status: "Inactive" },
				{ id: "6", name: "Divya Nair", department: "Engineering", email: "divya.nair@example.com", age: 26, joiningDate: "2023-02-18", status: "Active" },
				{ id: "7", name: "Vikram Rao", department: "Support", email: "vikram.rao@example.com", age: 38, joiningDate: "2018-09-30", status: "Active" },
				{ id: "8", name: "Meera Joshi", department: "Design", email: "meera.joshi@example.com", age: 24, joiningDate: "2024-04-12", status: "Active" },
				{ id: "9", name: "Karthik Iyer", department: "QA", email: "karthik.iyer@example.com", age: 32, joiningDate: "2020-06-25", status: "Inactive" },
				{ id: "10", name: "Anjali Gupta", department: "Admin", email: "anjali.gupta@example.com", age: 30, joiningDate: "2021-12-01", status: "Active" }
			]
		}
	}
	render(){
		return <div>
			{
				this.state.employeeList.length != 0 ? 
				(
					<table border={1} cellPadding={10} cellSpacing={0} width={"80%"}>
						<thead>
							<tr style={{backgroundColor:"red"}}>
								<th>
									Id
								</th>
								<th>
									Name
								</th>
								<th>
									Department
								</th>
								<th>
									Email
								</th>
								<th>
									Age
								</th>
								<th>
									DOJ
								</th>
								<th>
									Status
								</th>
							</tr>
						</thead>
						<tbody>
							{
								this.state.employeeList.map(
									(value, index) => {
										const {id, name, department, email, age, joiningDate, status}	=	value
										return <Fragment>
											<tr>
												<td>
													{id}
												</td>
												<td>
													{name}
												</td>
												<td>
													{department}
												</td>
												<td>
													{email}
												</td>
												<td>
													{age}
												</td>
												<td>
													{joiningDate}
												</td>
												<td>
													{status}
												</td>
											</tr>
										</Fragment>
									}
								)
							}
						</tbody>
					</table>
				)
				:
				(
					<div> No employee found </div>
				)
			}
		</div>
	}
}