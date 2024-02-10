import glob from "glob-all";

export default async ({
    dir = process.cwd(),
    pattern = "*",
    nodir = false,
    dot = false,
}) => {

    if (!Array.isArray(pattern)) pattern = [pattern];

    const options = {
        cwd: dir,
        nodir,
        dot
    }
    return glob.sync(pattern, options);
}