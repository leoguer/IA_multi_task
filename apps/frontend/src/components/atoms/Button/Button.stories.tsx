import preview from '../../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({
    title: 'Atoms/Button',
    component: Button,
    argTypes:{
        children:{
            control: 'text',
            description: 'Contenu html du bouton'
        }
    },
    args: {
        children: "hello",
        size: "md",
        type: "regular",
        style: "neutral",
        disabled: false
    },
    render: ({ children, ...args }) => (
        <Button {...args}>
            <span
                dangerouslySetInnerHTML={{
                    __html: String(children),
                }}
            />
        </Button>
    ),
})

export const Default = meta.story();
