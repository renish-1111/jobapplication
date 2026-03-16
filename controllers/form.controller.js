const formService = require("../services/form.service")

class formController {

    async insertForm(req, res, next) {
        try {
            let basic_detail = {
                fname: req.body.fname,
                lname: req.body.lname,
                designation: req.body.designation,
                email: req.body.email,
                phone: req.body.phone,
                gender: (req.body.gender === "male") ? 1 : 0,
                bod: req.body.bod
            }
            basic_detail.relationshipstatus = 1
            let address = {
                address1: req.body.address1,
                address2: req.body.address2,
                state: req.body.state,
                city: req.body.city,
                zipcode: req.body.zipcode
            }
            let educations = {
                board_ssc: req.body.board_ssc,
                pass_year_ssc: req.body.pass_year_ssc,
                percentage_ssc: req.body.percentage_ssc,
                board_hsc_diploma: req.body.board_hsc_diploma,
                percentage_hsc_diploma: req.body.percentage_hsc_diploma,
                pass_year_hsc_diploma: req.body.pass_year_hsc_diploma,
                course_bachelor: req.body.course_bachelor,
                university_bachelor: req.body.university_bachelor,
                pass_year_bachelor: req.body.pass_year_bachelor,
                percentage_bachelor: req.body.percentage_bachelor,
                course_master: req.body.course_master,
                university_master: req.body.university_master,
                percentage_master: req.body.percentage_master,
                pass_year_master: req.body.pass_year_master,
            }


            let i;
            i = 1
            while (req.body[`course_degree_${i}`]) {
                educations[`course_degree_${i}`] = req.body[`course_degree_${i}`];
                educations[`university_degree_${i}`] = req.body[`university_degree_${i}`];
                educations[`pass_year_degree_${i}`] = req.body[`pass_year_degree_${i}`];
                educations[`percentage_degree_${i}`] = req.body[`percentage_degree_${i}`];
                i++;
            }


            let expirience = {
                company_name_1: req.body.company_name_1,
                company_designation_1: req.body.company_designation_1,
                company_from_1: req.body.company_from_1,
                company_to_1: req.body.company_to_1,
            }

            i = 2
            while (req.body[`company_name_${i}`]) {
                expirience[`company_name_${i}`] = req.body[`company_name_${i}`];
                expirience[`company_designation_${i}`] = req.body[`company_designation_${i}`];
                expirience[`company_from_${i}`] = req.body[`company_from_${i}`];
                expirience[`company_to_${i}`] = req.body[`company_to_${i}`];
                i++;
            }

            let language = {
                language_name_1: req.body.language_name_1,
                language_read_1: req.body.language_read_1,
                language_write_1: req.body.language_write_1,
                language_speak_1: req.body.language_speak_1,
            }

            i = 2
            while (req.body[`language_name_${i}`]) {
                language[`language_name_${i}`] = req.body[`language_name_${i}`];
                language[`language_read_${i}`] = req.body[`language_read_${i}`];
                language[`language_write_${i}`] = req.body[`language_write_${i}`];
                language[`language_speak_${i}`] = req.body[`language_speak_${i}`];
                i++;
            }

            let technology = {
                technology_name_1: req.body.technology_name_1,
                technology_level_1: req.body.technology_level_1,
            }

            i = 2
            while (req.body[`technology_name_${i}`]) {
                technology[`technology_name_${i}`] = req.body[`technology_name_${i}`];
                technology[`technology_level_${i}`] = req.body[`technology_level_${i}`];
                i++;
            }

            let referance = {
                referance_name_1: req.body.referance_name_1,
                referance_contact_1: req.body.referance_contact_1,
                referance_relation_1: req.body.referance_relation_1,
            }

            i = 2
            while (req.body[`referance_name_${i}`]) {
                referance[`referance_name_${i}`] = req.body[`referance_name_${i}`];
                referance[`referance_contact_${i}`] = req.body[`referance_contact_${i}`];
                referance[`referance_relation_${i}`] = req.body[`referance_relation_${i}`];
                i++;
            }

            let Preferances = {
                preferd_location: req.body.preferd_location,
                notice_period: req.body.notice_period,
                expacted_ctc: req.body.expacted_ctc,
                current_ctc: req.body.current_ctc,
                department: req.body.department,
            }
            console.log({ basic_detail, address, educations, expirience, language, technology, referance, Preferances });

            const basicDetailId = await formService.insertForm(basic_detail, address, educations, expirience, language, technology, referance, Preferances);

            res.status(201).json({ message: "Form submitted successfully", basicDetailId });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new formController();