import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  viewChild,
} from '@angular/core';

/** Modal question for actions that cannot be undone. Cancel is focused first. */
@Component({
  selector: 'app-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog #dialog class="dialog" aria-labelledby="confirm-title" aria-describedby="confirm-text">
      <h2 id="confirm-title" class="text-xl">{{ heading() }}</h2>
      <p id="confirm-text" class="mt-2 text-ink-soft">{{ text() }}</p>
      <div class="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" class="button-secondary" (click)="close()">{{ cancel() }}</button>
        <button type="button" class="button-primary" (click)="accept()">{{ confirm() }}</button>
      </div>
    </dialog>
  `,
})
export class ConfirmDialog {
  readonly heading = input.required<string>();
  readonly text = input.required<string>();
  readonly confirm = input.required<string>();
  readonly cancel = input.required<string>();
  readonly confirmed = output();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected accept(): void {
    this.close();
    this.confirmed.emit();
  }
}
