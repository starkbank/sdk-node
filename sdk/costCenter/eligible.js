const SubResource = require('starkcore').SubResource;

class Eligible extends SubResource {
    /**
     *
     * costcenter.Eligible object
     *
     * @description The costcenter.Eligible object identifies an entity allowed to approve the payment requests that activate a costcenter.Rule.
     *
     * Parameters (required):
     * @param id [string]: unique id of the entity allowed to approve. ex: '5656565656565656'
     * @param type [string]: entity type. Options: 'member', 'project', 'organization', 'box' or 'system'
     *
     * Attributes (return-only):
     * @param name [string]: entity name. ex: 'Tony Stark'
     * @param email [string]: entity email. ex: 'tony@starkbank.com'
     * @param pictureUrl [string]: entity profile picture URL
     * @param status [string]: entity status. ex: 'active'
     *
     */
    constructor({id, type, name = null, email = null, pictureUrl = null, status = null}) {
        super();
        this.id = id;
        this.type = type;
        this.name = name;
        this.email = email;
        this.pictureUrl = pictureUrl;
        this.status = status;
    }
}

exports.Eligible = Eligible;
exports.resource = {'class': exports.Eligible, 'name': 'Eligible'};
