import { useState, useEffect } from "react";
import { Typography, Form, Input, Select, InputNumber, Button, Descriptions, Card, App } from "antd";

const { Title } = Typography;

const countryOptions = [
    { label: 'Україна', value: 'ua' },
    { label: 'США', value: 'us' },
    { label: 'Великобританія', value: 'uk' },
    { label: 'Німеччина', value: 'de' },
    { label: 'Польща', value: 'pl' },
];

function Wizard() {
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [submittedData, setSubmittedData] = useState(null);
    const [submittable, setSubmittable] = useState(false);
    
    const values = Form.useWatch([], form);

    useEffect(() => {
        form.validateFields({ validateOnly: true })
            .then(() => setSubmittable(true))
            .catch(() => setSubmittable(false));
    }, [form, values]);

    const onFinish = (values) => {
        setSubmittedData(values);
        message.success('Форма успішно відправлена!');
    };

    const handleReset = () => {
        form.resetFields();
        setSubmittedData(null);
    };

    if (submittedData) {
        return (
            <div>
                <Title level={2}>Підсумок</Title>
                <Card>
                    <Descriptions bordered column={1}>
                        <Descriptions.Item label="Ім'я">{submittedData.name}</Descriptions.Item>
                        <Descriptions.Item label="Email">{submittedData.email}</Descriptions.Item>
                        <Descriptions.Item label="Країна">
                            {countryOptions.find(c => c.value === submittedData.country)?.label || submittedData.country}
                        </Descriptions.Item>
                        <Descriptions.Item label="Вік">{submittedData.age}</Descriptions.Item>
                    </Descriptions>
                    <Button type="primary" onClick={handleReset} style={{ marginTop: 24 }}>
                        Почати заново
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <div>
            <Title level={2}>Реєстрація</Title>
            <Card style={{ maxWidth: 600 }}>
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    autoComplete="off"
                >
                    <Form.Item
                        label="Ім'я"
                        name="name"
                        rules={[
                            { required: true, message: 'Будь ласка, введіть ваше ім\'я' },
                            { min: 2, message: 'Ім\'я повинно містити мінімум 2 символи' }
                        ]}
                    >
                        <Input placeholder="Введіть ім'я" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Будь ласка, введіть email' },
                            { type: 'email', message: 'Введіть коректний email' }
                        ]}
                    >
                        <Input placeholder="Введіть email" />
                    </Form.Item>

                    <Form.Item
                        label="Країна"
                        name="country"
                        rules={[{ required: true, message: 'Будь ласка, оберіть країну' }]}
                    >
                        <Select
                            placeholder="Оберіть країну"
                            options={countryOptions}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Вік"
                        name="age"
                        rules={[
                            { required: true, message: 'Будь ласка, введіть вік' },
                            { type: 'number', min: 18, max: 100, message: 'Вік повинен бути від 18 до 100' }
                        ]}
                    >
                        <InputNumber placeholder="18" style={{ width: '100%' }} />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            disabled={!submittable}
                        >
                            Відправити
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}

export default Wizard;
