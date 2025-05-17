import { DialogContent,import * as Dialog from '@radix-ui/react-dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

export default function MyDialog() {
  return (
      <Dialog.Root>
            <Dialog.Trigger asChild>
                    <button>Open Dialog</button>
                          </Dialog.Trigger>

                                <Dialog.Portal>
                                        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                                                <Dialog.Content className="fixed top-1/2 left-1/2 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-lg">
                                                          <VisuallyHidden>
                                                                      <Dialog.Title>Animal Choice</Dialog.Title>
                                                                                </VisuallyHidden>

                                                                                          {/* Your content */}
                                                                                                    <p>This is your dialog content.</p>

                                                                                                              <Dialog.Close asChild>
                                                                                                                          <button className="mt-4">Close</button>
                                                                                                                                    </Dialog.Close>
                                                                                                                                            </Dialog.Content>
                                                                                                                                                  </Dialog.Portal>
                                                                                                                                                      </Dialog.Root>
                                                                                                                                                        );
                                                                                                                                                        }