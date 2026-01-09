import { Create, SimpleForm, TextInput } from "react-admin";

const UserCreate = () => {
    return (
        <Create>
            <SimpleForm>
                <TextInput
                    source="name"
                    fullWidth
                />

                <TextInput
                    source="email"
                    type="email"
                    fullWidth
                />

                <TextInput
                    source="phone"
                    fullWidth
                />
            </SimpleForm>
        </Create>
    );
};

export default UserCreate;
