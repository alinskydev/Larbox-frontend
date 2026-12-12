import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import FormScope from '@/components/form/FormScope';
import TextEditorInput from '@/components/inputs/TextEditorInput';

function renderEditor(): Document {
    render(
        <FormScope record={{ content: '<p>Text</p>' }}>
            <TextEditorInput name="content" />
        </FormScope>,
    );

    const page = screen.getByTitle<HTMLIFrameElement>('content').contentDocument!;
    Object.defineProperty(page.body, 'innerText', { get: () => page.body.textContent });
    page.execCommand = vi.fn(() => true);

    return page;
}

function edit(page: Document, html: string): void {
    page.body.innerHTML = html;
    fireEvent.input(page.body);
}

describe('TextEditorInput', () => {
    it('switches between the editor and the source code', async () => {
        const user = userEvent.setup();
        renderEditor();

        expect(screen.getByTitle('content')).toBeVisible();
        expect(screen.getByLabelText('content')).not.toBeVisible();

        await user.click(screen.getByTitle('Исходный код'));

        expect(screen.getByLabelText('content')).toBeVisible();
        expect(screen.getByLabelText('content')).toHaveValue('<p>Text</p>');
        expect(screen.queryByTitle('Жирный')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Вернуться в редактор' }));

        expect(screen.getByTitle('content')).toBeVisible();
        expect(screen.getByTitle('Жирный')).toBeInTheDocument();
    });

    it('shows the HTML in the editor and saves the edited HTML to the form', () => {
        const page = renderEditor();

        expect(page.body.innerHTML).toBe('<p>Text</p>');

        edit(page, '<p>New</p>');

        expect(screen.getByLabelText('content')).toHaveValue('<p>New</p>');
    });

    it('isolates the frame from scripts and files', () => {
        renderEditor();

        expect(screen.getByTitle('content')).toHaveAttribute('sandbox', 'allow-same-origin');
        expect(screen.getByTitle('content')).toHaveAttribute(
            'srcdoc',
            expect.stringContaining(`content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'"`),
        );
    });

    it('starts empty without the value', () => {
        render(<TextEditorInput name="content" />);

        expect(screen.getByLabelText('content')).toHaveValue('');
        expect(screen.getByTitle<HTMLIFrameElement>('content').contentDocument!.body).toBeEmptyDOMElement();
    });

    it('saves the editor without text as empty unless it has media', () => {
        const page = renderEditor();

        edit(page, '<p> <br></p>');

        expect(screen.getByLabelText('content')).toHaveValue('');

        edit(page, '<p><img src="photo.png"></p>');

        expect(screen.getByLabelText('content')).toHaveValue('<p><img src="photo.png"></p>');
    });

    it('runs the commands of the toolbar, the styles and the colors', async () => {
        const user = userEvent.setup();
        const page = renderEditor();

        await user.click(screen.getByTitle('Жирный'));
        await user.selectOptions(screen.getByTitle('Стиль'), 'h2');
        fireEvent.change(screen.getByTitle('Цвет текста'), { target: { value: '#ff0000' } });

        expect(vi.mocked(page.execCommand).mock.calls).toEqual([
            ['bold', false, undefined],
            ['formatBlock', false, 'h2'],
            ['foreColor', false, '#ff0000'],
        ]);
    });

    it('asks the address of the link and does nothing when it is canceled', async () => {
        const user = userEvent.setup();
        const page = renderEditor();
        vi.spyOn(globalThis, 'prompt').mockReturnValueOnce('https://larbox.uz').mockReturnValueOnce(null);

        await user.click(screen.getByTitle('Ссылка'));
        await user.click(screen.getByTitle('Ссылка'));

        expect(prompt).toHaveBeenCalledTimes(2);
        expect(prompt).toHaveBeenCalledWith('Адрес ссылки', 'https://');
        expect(vi.mocked(page.execCommand).mock.calls).toEqual([['createLink', false, 'https://larbox.uz']]);
    });

    it('keeps the value when the frame has no document', async () => {
        const user = userEvent.setup();
        render(
            <FormScope record={{ content: '<p>Text</p>' }}>
                <TextEditorInput name="content" />
            </FormScope>,
        );

        const frame = screen.getByTitle<HTMLIFrameElement>('content');
        Object.defineProperty(frame, 'contentDocument', { value: null });

        fireEvent.load(frame);
        await user.click(screen.getByTitle('Жирный'));

        expect(screen.getByLabelText('content')).toHaveValue('<p>Text</p>');
    });
});
