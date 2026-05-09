import { execa } from "execa";

export async function runCommand(command: string) {
  try {
    const { stdout } = await execa(command, {
      shell: true,
    });

    return stdout;
  } catch (err: any) {
    return err.stderr;
  }
}
